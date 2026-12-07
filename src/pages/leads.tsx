import { useEffect, useState } from "react";
import { Alert, Box, Chip, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import api from "../services/api";
import type { leads } from "../models/types";

export default function Leads() {
  const [leads, setLeads] = useState<leads[]>([]);
  const [error, setError] = useState("");
  useEffect(() => { api.get<leads[]>("/leads").then((r) => setLeads(r.data)).catch(() => setError("Could not load leads.")); }, []);
  return <Box><Typography variant="h4"  sx={{ mb: 2 }}>Leads</Typography>{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}<TableContainer component={Paper}><Table><TableHead><TableRow><TableCell>Lead name</TableCell><TableCell>Source</TableCell><TableCell>Stage</TableCell><TableCell>Potential value</TableCell></TableRow></TableHead><TableBody>{leads.map((lead) => <TableRow key={lead.id}><TableCell>{lead.name}</TableCell><TableCell>{lead.source}</TableCell><TableCell><Chip label={lead.stage} size="small" /></TableCell><TableCell>৳{lead.value.toLocaleString()}</TableCell></TableRow>)}</TableBody></Table></TableContainer></Box>;
}