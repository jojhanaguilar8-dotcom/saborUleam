var configFb = {
  apiKey: "AIzaSyAfY-FQ-kXpfVi_W08zYjSlb46B-_mjR3o",
  authDomain: "https://firebaseapp.com",
  projectId: "agromarket-firebase-fecb8",
  storageBucket: "agromarket-firebase-fecb8.firebasestorage.app",
  messagingSenderId: "386570757542",
  appId: "1:386570757542:web:695419d3a17d86cf7f1b67"
};

if (typeof firebase !== "undefined" && !firebase.apps.length) {
  firebase.initializeApp(configFb);
}

window.auth = firebase.auth();
window.db = firebase.firestore();
window.DOMINIO_ULEAM = "@uleam.edu.ec";
window.CLOUDINARY_CLOUD_NAME = "njug5j6i";
window.CLOUDINARY_UPLOAD_PRESET = "agromarket_preset";

window.authService = {
  redirigirPorRol: function(rol) {
    if (rol === "admin") window.location.href = "/admin/dashboard.html";
    else if (rol === "repartidor") window.location.href = "/repartidor/entregas.html";
    else window.location.href = "/catalogo.html";
  },
  protegerPagina: function(rolesPermitidos) {
    rolesPermitidos = rolesPermitidos || [];
    var self = this;
    return new Promise(function(resolve, reject) {
      window.auth.onAuthStateChanged(async function(user) {
        if (!user) {
          window.location.href = "/login.html";
          return reject("No autenticado");
        }
        try {
          var doc = await window.db.collection("usuarios").doc(user.uid).get({ source: "server" });
          if (!doc.exists || !doc.data().activo) {
            await window.auth.signOut();
            window.location.href = "/login.html";
            return reject("Usuario sin perfil o inactivo");
          }
          var perfil = doc.data();
          if (rolesPermitidos.length > 0 && rolesPermitidos.indexOf(perfil.rol) === -1) {
            self.redirigirPorRol(perfil.rol);
            return reject("Acceso denegado");
          }
          resolve(perfil);
        } catch (err) {
          reject(err);
        }
      });
    });
  },
  logout: async function() {
    await window.auth.signOut();
    window.location.href = "/login.html";
  }
};