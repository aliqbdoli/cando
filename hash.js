// hash.js
import bcrypt from "bcrypt";

const run = async () => {
  const hash = await bcrypt.hash("alifatemehpassword", 10);
  console.log("🔐 Your hashed password:");
  console.log(hash);
};

run();