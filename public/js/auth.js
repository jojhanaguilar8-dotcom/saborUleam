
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