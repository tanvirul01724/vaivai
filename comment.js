import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { 
  getFirestore, collection, addDoc, onSnapshot 
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB88_eR-nk6HaFJuS-hmsMnIWxBxWN4Gzs",
  authDomain: "vaivai-8bc9e.firebaseapp.com",
  projectId: "vaivai-8bc9e"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const ref = collection(db, "comments");

// add comment
window.addComment = async function(){
  let name = document.getElementById("name").value;
  let comment = document.getElementById("comment").value;

  await addDoc(ref, {
    name,
    comment
  });
};

// load comments
onSnapshot(ref, (snap)=>{
  let html = "";
  snap.forEach(doc=>{
    let d = doc.data();
    html += `<p><b>${d.name}</b>: ${d.comment}</p>`;
  });

  document.getElementById("commentList").innerHTML = html;
});