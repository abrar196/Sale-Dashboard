import { useCallback, useEffect, useMemo, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  InputAdornment
} from "@mui/material";

import { Plus, Search, Trash2, Edit2 } from "react-feather";

import type { Customer, CustomerInput } from "../models/types";

import {
  createCustomer,
  deleteCustomer,
  getCustomer,
  updateCustomer
} from "../services/customerService";

const emptyForm: CustomerInput = {
  name: "",
  email: "",
  phone: "",
  city: "",
  status: "Active"
};

export default function Customers() {

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState<CustomerInput>(emptyForm);

  // Load customers
  const load = useCallback(async () => {
    try {
      setLoading(true);

      const data = await getCustomer();

      setCustomers(data);
      setError("");

    } catch (error) {

      console.error("Loading customers failed:", error);

      setError("Unable to load customers. Check JSON Server.");

    } finally {

      setLoading(false);

    }
  }, []);

  // Initial loading
  useEffect(() => {
    void load();
  }, [load]);

  // Search customers
  const filtered = useMemo(() => {

    return customers.filter((customer) =>
      `${customer.name} ${customer.email} ${customer.city}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  }, [customers, search]);

  // Add customer
  function startAdd() {

    setEditingId(null);
    setForm({ ...emptyForm });
    setError("");
    setOpen(true);

  }

  // Edit customer
  function startEdit(customer: Customer) {

    setEditingId(customer.id);

    setForm({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      city: customer.city,
      status: customer.status
    });

    setError("");
    setOpen(true);

  }

  // Save customer
  async function save() {

    if (!form.name.trim() || !form.email.trim()) {

      setError("Name and email are required.");
      return;

    }

    try {

      setError("");

      const customerData: CustomerInput = {
        ...form,
        name: form.name.trim(),
        email: form.email.trim()
      };

      if (editingId !== null) {

        await updateCustomer(editingId, customerData);

      } else {

        await createCustomer(customerData);

      }

      setOpen(false);
      setForm({ ...emptyForm });
      setEditingId(null);

      await load();

    } catch (error) {

      console.error("Saving customer failed:", error);

      setError("Could not save the customer.");

    }

  }

  // Delete customer
  async function remove(id: string) {

    const confirmed = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmed) return;

    try {

      await deleteCustomer(id);

      await load();

    } catch (error) {

      console.error("Deleting customer failed:", error);

      setError("Could not delete the customer.");

    }

  }

  return (

    <Box>

      {/* Page Header */}

      <div className="page-heading">

        <div>

          <Typography variant="h4" >
            Customers
          </Typography>

          <Typography color="text.secondary">
            Create, search, edit and remove customer records.
          </Typography>

        </div>

        <Button
          variant="contained"
          startIcon={<Plus size={17} />}
          onClick={startAdd}
        >
          Add customer
        </Button>

      </div>

      {/* Error Message */}

      {error && (

        <Alert
          severity="error"
          sx={{ mb: 2 }}
          onClose={() => setError("")}
        >
          {error}
        </Alert>

      )}

      {/* Search */}

      <TextField
        size="small"
        placeholder="Search name, email or city"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search size={17} />
              </InputAdornment>
            )
          }
        }}
        sx={{
          mb: 2,
          width: { xs: "100%", sm: 360 },
          bgcolor: "white"
        }}
      />

      {/* Customer Table */}

      <TableContainer component={Paper}>

        <Table>

          <TableHead>

            <TableRow>

              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>City</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>

            </TableRow>

          </TableHead>

          <TableBody>

            {loading ? (

              <TableRow>
                <TableCell colSpan={6} align="center">
                  Loading customers...
                </TableCell>
              </TableRow>

            ) : (

              filtered.map((customer) => (

                <TableRow key={customer.id} hover>

                  <TableCell>{customer.name}</TableCell>

                  <TableCell>{customer.email}</TableCell>

                  <TableCell>{customer.phone}</TableCell>

                  <TableCell>{customer.city}</TableCell>

                  <TableCell>

                    <Chip
                      size="small"
                      label={customer.status}
                      color={
                        customer.status === "Active"
                          ? "success"
                          : "default"
                      }
                    />

                  </TableCell>

                  <TableCell align="right">

                    <Button
                      size="small"
                      onClick={() => startEdit(customer)}
                    >
                      <Edit2 size={16} />
                    </Button>

                    <Button
                      size="small"
                      color="error"
                      onClick={() => void remove(customer.id)}
                    >
                      <Trash2 size={16} />
                    </Button>

                  </TableCell>

                </TableRow>

              ))

            )}

            {!loading && filtered.length === 0 && (

              <TableRow>
                <TableCell colSpan={6} align="center">
                  No customers found.
                </TableCell>
              </TableRow>

            )}

          </TableBody>

        </Table>

      </TableContainer>

      {/* Add / Edit Dialog */}

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >

        <DialogTitle>

          {editingId !== null
            ? "Edit customer"
            : "Add customer"}

        </DialogTitle>

        <DialogContent className="form-fields">

          <TextField
            label="Full name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            fullWidth
            required
          />

          <TextField
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            fullWidth
            required
          />

          <TextField
            label="Phone"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
            fullWidth
          />

          <TextField
            label="City"
            value={form.city}
            onChange={(e) =>
              setForm({ ...form, city: e.target.value })
            }
            fullWidth
          />

          <TextField
            select
            label="Status"
            value={form.status}
            onChange={(e) =>
              setForm({
                ...form,
                status: e.target.value as CustomerInput["status"]
              })
            }
            fullWidth
          >

            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>

          </TextField>

        </DialogContent>

        <DialogActions>

          <Button onClick={() => setOpen(false)}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={() => void save()}
          >
            Save
          </Button>

        </DialogActions>

      </Dialog>

    </Box>

  );

}