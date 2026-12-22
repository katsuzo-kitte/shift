// ===================================================================
//  スマホへの通知（Firebase）の設定
//  Firebase の画面「プロジェクトの設定 → 全般 → マイアプリ（ウェブ）」に出る
//  firebaseConfig の中身と、「Cloud Messaging → ウェブプッシュ証明書」の鍵（VAPID）を貼ります。
//  ここに書くのは「公開してよい設定」だけです（秘密の鍵はGASのスクリプト プロパティに入れます）。
//  空のままなら、通知の機能は出ません（ほかの機能はそのまま使えます）。
// ===================================================================
self.FIREBASE_CONFIG = {
  apiKey: "AIzaSyC678op2E6NxD_ZmLC1-yx6r2Ybfjfwzzg",
  authDomain: "katsuzo-staff.firebaseapp.com",
  projectId: "katsuzo-staff",
  storageBucket: "katsuzo-staff.firebasestorage.app",
  messagingSenderId: "756531676178",
  appId: "1:756531676178:web:bd2ee0a53eca079ba944cb"
};
self.FIREBASE_VAPID_KEY = "BPt8WVnSC7aMNm834h2fdN_ZlzIxcpHzcFb_DB1VRailZ1kjxZNnM9KyviANxdh42kUu6dntGeOOcLZwFYgePAc";
