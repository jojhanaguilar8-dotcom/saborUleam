const firebaseConfig = {
  apiKey: "AIzaSyAfY-FQ-kXpfVi_W08zYjSlb46B-_mjR3o",
  authDomain: "agromarket-firebase-fecb8.firebaseapp.com",
  projectId: "agromarket-firebase-fecb8",
  storageBucket: "agromarket-firebase-fecb8.firebasestorage.app",
  messagingSenderId: "386570757542",
  appId: "1:386570757542:web:695419d3a17d86cf7f1b67",
  measurementId: "G-PK05859S84"
};
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

window.auth = firebase.auth();
window.db = firebase.firestore();
window.db.settings({
  experimentalAutoDetectLongPolling: true,
  useFetchStreams: false
});
window.DOMINIO_ULEAM = "@uleam.edu.ec";
window.CLOUDINARY_CLOUD_NAME = "njug5j6i";
window.CLOUDINARY_UPLOAD_PRESET = "agromarket_preset";