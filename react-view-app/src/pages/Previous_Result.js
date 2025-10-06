// src/pages/PreviousResult.js
import React, { useEffect, useState } from "react";
import Layout from '../components/layout/Layout';
import { getAll, reanalyzeById } from '../services/analysis';

export default function PreviousResult() {
    const [rows, setRows] = useState([]);
    const [reanalyzingId, setReanalyzingId] = useState(null);
    const [loading, setLoading] = useState(true);

    const [q, setQ] = useState("");
    const [label, setLabel] = useState("");
    const [perPage, setPerPage] = useState(10);

    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [lastPage, setLastPage] = useState(1);

    async function fetchData(p = page) {
        try {
            setLoading(true);
            const data = await getAll({ page: p, perPage, q, label });
            setRows(Array.isArray(data?.data) ? data.data : []);
            setPage(data?.current_page ?? 1);
            setLastPage(data?.last_page ?? 1);
            setTotal(data?.total ?? 0);
        } catch (e) {
            console.error(e);
            setRows([]);
            setPage(1);
            setLastPage(1);
            setTotal(0);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { fetchData(1); }, []);

    useEffect(() => { fetchData(1); }, [q, label, perPage]);

    async function handleReanalyze(row) {
        try {
            setReanalyzingId(row.id);
            const res = await reanalyzeById(row.id);
            setRows(prev =>
                prev.map(r =>
                    r.id === row.id
                        ? {
                            ...r,
                            label: res.data.label,
                            confidence: res.data.confidence,
                            updated_at: new Date().toISOString().slice(0, 19).replace('T', ' ')
                        }
                        : r
                )
            );
        } catch (e) {
            console.error(e);
        } finally {
            setReanalyzingId(null);
        }
    }

    return (<div className="mb-4">
        <Layout />
        <div className="mt-5 container card shadow-sm p-4">
            <h3 className="mt-3 mb-4"><i class="fa-solid fa-square-poll-vertical"></i> Previous Result</h3>

            <div className="row g-3 align-items-end mb-3">
                <div className="col-md-5">
                    <label className="form-label">Search text</label>
                    <input
                        className="form-control"
                        placeholder="Type to search in text..."
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                    />
                </div>
                <div className="col-md-3">
                    <label className="form-label">Label</label>
                    <select
                        className="form-select"
                        value={label}
                        onChange={(e) => setLabel(e.target.value)}
                    >
                        <option value="">All</option>
                        <option value="sport">Sport</option>
                        <option value="finance">Finance</option>
                        <option value="neutral">Neutral</option>
                    </select>
                </div>
                <div className="col-md-2">
                    <label className="form-label">Per page</label>
                    <select
                        className="form-select"
                        value={perPage}
                        onChange={(e) => setPerPage(parseInt(e.target.value, 10))}
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={25}>25</option>
                    </select>
                </div>
                <div className="col-md-2 d-flex">
                    <button
                        className="btn btn-secondary ms-auto"
                        onClick={() => {
                            setQ("");
                            setLabel("");
                            setPerPage(10);
                        }}
                    >
                        Reset
                    </button>
                </div>
            </div>

            {loading ? (
                <div
                    className="d-flex justify-content-center align-items-center"
                    style={{ minHeight: "200px" }}
                >
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <section>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                        <div className="text-muted">
                            Total: {total} • Page {page} / {lastPage}
                        </div>
                    </div>

                    <div className="table-responsive">
                        <table className="table table-striped table-hover align-middle">
                            <thead>
                                <tr>
                                    <th style={{ width: 60 }}>#</th>
                                    <th>Text</th>
                                    <th style={{ width: 110 }}>Label</th>
                                    <th style={{ width: 130 }}>Confidence</th>
                                    <th style={{ width: 190 }}>Created at</th>
                                    <th style={{ width: 190 }}>Last update</th>
                                    <th style={{ width: 140 }}>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="text-center text-muted">
                                            No results found
                                        </td>
                                    </tr>
                                ) : (
                                    rows.map((r, i) => (
                                        <tr key={r.id ?? i}>
                                            <th scope="row">
                                                {(page - 1) * perPage + (i + 1)}
                                            </th>
                                            <td className="text-truncate" style={{ maxWidth: "200px" }}>
                                                {r.text}
                                            </td>
                                            <td>
                                                <span
                                                    className={`p-2 badge ${r.label === "sport"
                                                        ? "bg-success"
                                                        : r.label === "finance"
                                                            ? "bg-primary"
                                                            : "bg-secondary"
                                                        }`}
                                                >
                                                    {r.label}
                                                </span>
                                            </td>
                                            <td>
                                                {typeof r.confidence === "number"
                                                    ? `${(r.confidence * 100).toFixed(1)}%`
                                                    : r.confidence}
                                            </td>
                                            <td>
                                                {new Date(r.created_at).toLocaleString("en-UK", {
                                                    timeZone: "Asia/Amman",
                                                    year: "numeric",
                                                    month: "2-digit",
                                                    day: "2-digit",
                                                    hour: "2-digit",
                                                    minute: "2-digit",
                                                    second: "2-digit",
                                                    hour12: false,
                                                })}
                                            </td>
                                            <td>
                                                {new Date(r.updated_at).toLocaleString("en-UK", {
                                                    timeZone: "Asia/Amman",
                                                    year: "numeric",
                                                    month: "2-digit",
                                                    day: "2-digit",
                                                    hour: "2-digit",
                                                    minute: "2-digit",
                                                    second: "2-digit",
                                                    hour12: false,
                                                })}
                                            </td>
                                            <td>
                                                <button
                                                    className="btn btn-primary btn-sm"
                                                    onClick={() => handleReanalyze(r)}
                                                    disabled={reanalyzingId === r.id}
                                                >
                                                    <i className="fa fa-sync-alt me-1"></i>
                                                    {reanalyzingId === r.id
                                                        ? "Re-analyzing..."
                                                        : "Re-analyze"}
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {rows.length > 0 && (
                        <nav>
                            <ul className="pagination justify-content-end">
                                <li className={`page-item ${page <= 1 ? "disabled" : ""}`}>
                                    <button
                                        className="page-link"
                                        onClick={() => fetchData(page - 1)}
                                    >
                                        ‹ Prev
                                    </button>
                                </li>
                                <li className="page-item disabled">
                                    <span className="page-link">
                                        Page {page} of {lastPage}
                                    </span>
                                </li>
                                <li
                                    className={`page-item ${page >= lastPage ? "disabled" : ""
                                        }`}
                                >
                                    <button
                                        className="page-link"
                                        onClick={() => fetchData(page + 1)}
                                    >
                                        Next ›
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    )}
                </section>
            )}
        </div>
    </div>
    );
}
