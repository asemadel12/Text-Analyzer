import React, { useState } from 'react';
import { analyze } from '../../services/analysis';
import Layout from '../../components/layout/Layout';
import './home-style.css';

export default function Home() {

    const [text, setText] = useState('');
    const [result, setResult] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAnalyze = async () => {
        setError('');
        setResult(null);

        if (!text.trim()) {
            setError('Please Enter a valid text');
            return;
        }
        try {
            setLoading(true);
            const result = await analyze(text);
            console.log(result);
            if (result.data.label)
                setResult(result.data)
        } catch (error) {

        } finally {
            setLoading(false);
        }
    };
    return (
        <div>
            <Layout />
            <div className="mt-5 container">
                <div className="d-flex card p-4 shadow-sm">
                    <h2 className="mt-2 mb-4 text-center">
                        Text Analyzer <i style={{ color: "#e4c619ff" }} className="fa-brands fa-searchengin"></i>
                    </h2>

                    <div className="mb-3">
                        <textarea
                            className="textarea-box form-control"
                            rows="5"
                            placeholder="Type or paste text here..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                        />
                    </div>
                    <div className='w-100 d-flex justify-content-center'>
                        <button
                            onClick={handleAnalyze}
                            className="analyze-btn w-50"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="spinner-border spinner-border-sm me-2" role="status" />
                            ) : (
                                "Analyze"
                            )}
                        </button>
                    </div>
                    {error && <div className="alert alert-danger mt-3">{error}</div>}

                    {result && (
                        <div className="alert alert-success mt-3">
                            <strong>Result:</strong> {result.label} <br />
                            <strong>Confidence:</strong> {Math.round(result.confidence * 100)}%
                        </div>
                    )}
                </div>
            </div>

        </div>
    );
}