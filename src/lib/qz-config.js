import apiClient from '@/api/client';

let qzSecurityInitialized = false;
let cachedCertificatePromise = null;

/**
 * Configuration de la sécurité QZ Tray pour l'impression silencieuse
 */
export const initQzSecurity = () => {
    const qz = window.qz;
    if (!qz || !qz.security) {
        return false;
    }

    if (qzSecurityInitialized) {
        return true;
    }

    // Définir l'algorithme SHA1 pour correspondre à OPENSSL_ALGO_SHA1 du backend
    if (typeof qz.security.setSignatureAlgorithm === 'function') {
        qz.security.setSignatureAlgorithm('SHA1');
    }

    // Chargement du certificat public depuis le serveur (mis en cache en mémoire)
    qz.security.setCertificatePromise((resolve, reject) => {
        if (!cachedCertificatePromise) {
            cachedCertificatePromise = apiClient.get('/qz/certificate')
                .then((res) => res.data)
                .catch((err) => {
                    cachedCertificatePromise = null;
                    throw err;
                });
        }
        cachedCertificatePromise.then(resolve).catch((err) => {
            console.error('Erreur chargement certificat QZ:', err);
            reject(err);
        });
    });

    // Signature des requêtes d'impression par le serveur (clé privée)
    qz.security.setSignaturePromise((toSign) => {
        return (resolve, reject) => {
            apiClient.post('/qz/sign', { request: toSign })
                .then((res) => resolve(res.data))
                .catch((err) => {
                    console.error('Erreur signature QZ:', err);
                    reject(err);
                });
        };
    });

    qzSecurityInitialized = true;
    return true;
};
