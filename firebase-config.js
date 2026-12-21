// ===================================================================
//  スマホへの通知（Firebase）の設定
//  Firebase の画面「プロジェクトの設定 → 全般 → マイアプリ（ウェブ）」に出る
//  firebaseConfig の中身と、「Cloud Messaging → ウェブプッシュ証明書」の鍵（VAPID）を貼ります。
//  ここに書くのは「公開してよい設定」だけです（秘密の鍵はGASのスクリプト プロパティに入れます）。
//  空のままなら、通知の機能は出ません（ほかの機能はそのまま使えます）。
// ===================================================================
self.FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
self.FIREBASE_VAPID_KEY = "";
