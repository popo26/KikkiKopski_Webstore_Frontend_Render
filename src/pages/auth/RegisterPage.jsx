import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AES_GCM, string_to_bytes } from "asmcrypto.js";
import * as base64 from "base64-js";

function encryptText(text, secretKey) {
  if (secretKey.length !== 32) {
    throw new Error("Key must be 32 bytes long");
  }

  const iv = crypto.getRandomValues(new Uint8Array(12)); // 12 bytes IV for AES-GCM
  const keyBytes = string_to_bytes(secretKey);
  const textBytes = string_to_bytes(text);

  // Encrypting the text
  const encryptedBytes = AES_GCM.encrypt(textBytes, keyBytes, iv);

  // Combine IV and encrypted bytes
  const combinedData = new Uint8Array(iv.length + encryptedBytes.length);
  combinedData.set(iv, 0);
  combinedData.set(encryptedBytes, iv.length);

  // Encode using Base64
  return base64.fromByteArray(combinedData);
}

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [rawHimitsu, setRawHimitsu] = useState("");
  // const [himitsu, setHimitsu] = useState("");
  const secretKey = import.meta.env.VITE_ASMCRYPTO_SECRET; // 16, 24, or 32 characters long

  const navigate = useNavigate();

  const handleHimitsuChange = (e) => {
    const inputValue = e.target.value;
    // console.log("Secret", secretKey);
    // console.log("Original", inputValue);

    setRawHimitsu(inputValue);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // const encryptedInput = encryptText(rawHimitsu, secretKey);
      // setHimitsu(encryptedInput);
      // console.log("Encrypted", encryptedInput);

      const himitsu = encryptText(rawHimitsu, secretKey);
      // console.log("himitsu", himitsu)

      const { data } = await axios.post(`/pre-register`, {
        email,
        password,
        himitsu,
      });
      //console.table({email, password})
      if (data?.error) {
        toast.error(data.error);
        setLoading(false);
      } else {
        toast.success("Please check your email to activate account");
        setLoading(false);
        navigate("/");
      }
    } catch (err) {
      console.log(err);
      toast.error("Something went wrong. Try again.");
      setLoading(false);
    }
  };

  return (
    <div style={{ height: "76vh" }}>
      <h1 className="display-1 bg-outline-secondary text-secondary p-5">
        Register
      </h1>
      <div className="container">
        <div className="row">
          <div className="col-lg-4 offset-lg-4">
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Enter your email"
                className="form-control mb-4"
                required
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="password"
                placeholder="Enter your password"
                className="form-control mb-4"
                required
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <input
                type="password"
                placeholder="What's your Himitsu"
                className="form-control mb-4"
                required
                autoFocus
                value={rawHimitsu}
                // onChange={(e) => setHimitsu(e.target.value)}
                onChange={handleHimitsuChange}
              />

              <button
                disabled={loading}
                className="btn btn-outline-secondary col-12 mb-4"
              >
                {loading ? "Waiting..." : "Register"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
