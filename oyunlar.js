// Stüdyonun oyunları. Meydan okuma sayfası (c/) bağlantıdaki g= değerini burada arar.
//   ad:       mağazadaki ad
//   android:  Google Play paket adı (Player Settings → Android → Package Name)
//   ios:      App Store kimliği, yalnızca rakamlar (App Store Connect → App Information → Apple ID); yoksa null
//   yayinda:  mağazada herkese açık mı; false iken sayfa "yakında" der, mağazaya göndermez
//   sema:     oyunun derin bağlantı şeması (oyun kuruluysa bağlantı oyunu bununla açar)
window.STUDIO_OYUNLAR = {
  firlatdiz: {
    ad: "Fırlat Diz",
    android: "com.studio.firlatdiz",
    ios: null,
    yayinda: false,
    sema: "studio-firlatdiz",
    ikon: "../img/firlatdiz.png",
    renk: "#1d2b53"
  }
};
