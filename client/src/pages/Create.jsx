import { useState } from "react";
import { ArrowDownToLine, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useAppContext } from "../context/AppContext.jsx";
import api, { getErrorMessage } from "../lib/api.js";

export default function Create() {
  const { credits, refreshCredits } = useAppContext();
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateImage(event) {
    event.preventDefault();
    setError("");
    setImage("");
    setLoading(true);
    try {
      const { data } = await api.post("/api/image/generate", { prompt });
      setImage(data.image);
      await refreshCredits();
      toast.success("Your image is ready!");
    } catch (requestError) {
      const message = getErrorMessage(requestError);
      setError(message);
      if (requestError.response?.status === 402) toast.info("Add credits to keep creating.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="page-shell">
      <div className="page-heading">
        <span className="eyebrow">A THOUGHT, MADE VISIBLE</span>
        <h1>What do you <span className="gradient-text">imagine?</span></h1>
        <p>Describe a scene, feeling, or impossible little world. We’ll bring it to life.</p>
      </div>
      <form className="create-card" onSubmit={generateImage}>
        <label htmlFor="prompt">Your image prompt</label>
        <textarea id="prompt" required minLength={3} maxLength={1000} value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="A tiny glass greenhouse on the moon, filled with glowing wildflowers, dreamy 3D illustration…" />
        <div className="create-controls"><span>{credits} {credits === 1 ? "credit" : "credits"} left</span><button className="button button-primary" type="submit" disabled={loading || !prompt.trim()}><Sparkles size={16} />{loading ? "Creating…" : "Generate image"}<ArrowRight size={15} /></button></div>
        {error && <p className="form-error" role="alert" style={{ marginTop: 17 }}>{error} {error.toLowerCase().includes("credit") && <Link to="/plans">View plans</Link>}</p>}
        {loading && <div className="loading-indicator" role="status"><span className="spinner" /><span>Making a little magic…</span></div>}
        {image && <div className="result-frame"><img src={image} alt={`AI generated artwork: ${prompt}`} /><div className="result-actions"><a className="button button-primary" href={image} download="imagify-creation.png"><ArrowDownToLine size={16} /> Download image</a><button type="button" className="button button-quiet" onClick={() => { setImage(""); setPrompt(""); }}>Create another</button></div></div>}
      </form>
    </section>
  );
}
