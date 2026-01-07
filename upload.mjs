import fs from "fs";
import csv from "csv-parser";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

// 🔴 PASTE KEYS HERE AGAIN
const firebaseConfig = {
  apiKey: "AIzaSyBSlZ2npSb4zua646o4WfnhiBPBJaiZwos",
  authDomain: "bursary-finder.firebaseapp.com",
  projectId: "bursary-finder",
  storageBucket: "bursary-finder.firebasestorage.app",
  messagingSenderId: "87076874508",
  appId: "1:87076874508:web:887e538039a48eeb410129",
  measurementId: "G-360J5L47DE"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const results = [];

console.log("🚀 Starting upload...");

fs.createReadStream("data.csv")
  .pipe(csv())
  .on("data", (data) => {
    const formattedOpp = {
      title: data["Title"] || "Untitled",
      company: data["Provider"] || "Unknown",
      type: data["Opportunity Type"] || "General",
      location: data["Location"] || "South Africa",
      closingDate: data["Deadline"] || "Open",
      applicationLink: data["Application Link"] || "#",
      fieldsOfStudy: data["Field/Focus Area"] ? data["Field/Focus Area"].split(",").map(s => s.trim()) : [],
      requirements: [data["Eligebility"], data["Academic Level"], data["Citizenship"], data["Extra requirement"]].filter(Boolean),
      createdAt: new Date()
    };
    results.push(formattedOpp);
  })
  .on("end", async () => {
    console.log(`found ${results.length} rows. Uploading...`);
    for (const opp of results) {
      await addDoc(collection(db, "opportunities"), opp);
      process.stdout.write(".");
    }
    console.log("\n🎉 Done!");
  });