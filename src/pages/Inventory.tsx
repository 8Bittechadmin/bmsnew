import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, AlertTriangle, Edit, Trash2, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Inventory = () => {

  const API_BASE = "http://localhost:5000/api";

  const [inventory, setInventory] = useState<any[]>([]);
  const [isAddItemDialogOpen, setIsAddItemDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const [itemForm, setItemForm] = useState({
    name: '',
    category: '',
    description: '',
    quantity: '',
    minQuantity: '',
    unit: '',
    vendor: ''
  });

  /* ---------------- FETCH INVENTORY ---------------- */

  const fetchInventory = async () => {
    const res = await fetch(`${API_BASE}/inventory`);
    const data = await res.json();
    setInventory(data);
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  /* ---------------- CATEGORIES ---------------- */

  const categories = [
    'all',
    ...Array.from(new Set(inventory.map(item => item.category)))
  ];

  const filteredInventory =
    selectedCategory === 'all'
      ? inventory
      : inventory.filter(item => item.category === selectedCategory);

  /* ---------------- ANALYTICS ---------------- */

  const analytics = {
    inStock: inventory.filter(i => i.quantity > i.minQuantity).length,
    lowStock: inventory.filter(i => i.quantity <= i.minQuantity && i.quantity > 0).length,
    outOfStock: inventory.filter(i => i.quantity === 0).length
  };

  const lowStockItems = inventory.filter(i => i.quantity <= i.minQuantity);

  /* ---------------- SAVE ITEM ---------------- */

  const handleSaveItem = async () => {

    const payload = {
      ...itemForm,
      quantity: Number(itemForm.quantity),
      minQuantity: Number(itemForm.minQuantity),
      lastRestocked: new Date().toISOString().split('T')[0]
    };

    if (editingItem) {

      await fetch(`${API_BASE}/inventory/${editingItem.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

    } else {

      await fetch(`${API_BASE}/inventory`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

    }

    setIsAddItemDialogOpen(false);
    setEditingItem(null);

    setItemForm({
      name: '',
      category: '',
      description: '',
      quantity: '',
      minQuantity: '',
      unit: '',
      vendor: ''
    });

    fetchInventory();
  };

  /* ---------------- DELETE ITEM ---------------- */

  const handleDeleteItem = async (id: string) => {

    if (!window.confirm('Are you sure you want to delete this item?')) return;

    await fetch(`${API_BASE}/inventory/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isDeleted: true })
    });

    fetchInventory();
  };

  /* ---------------- EDIT ITEM ---------------- */

  const openEditDialog = (item: any) => {

    setEditingItem(item);

    setItemForm({
      name: item.name,
      category: item.category,
      description: item.description || '',
      quantity: item.quantity.toString(),
      minQuantity: item.minQuantity.toString(),
      unit: item.unit,
      vendor: item.vendor
    });

    setIsAddItemDialogOpen(true);
  };

  return (
    <DashboardLayout>

      <PageHeader
        title="Inventory"
        description="Track and manage your inventory items"
        actions={
          <div className="flex gap-2">

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-40">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </SelectItem>
                ))}
              </SelectContent>

            </Select>

            <Button onClick={() => setIsAddItemDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Item
            </Button>

          </div>
        }
      />

      {/* Analytics */}

      <div className="grid gap-4 md:grid-cols-3 mb-6">

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-green-600">In Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {analytics.inStock}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-yellow-600">Low Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {analytics.lowStock}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-red-600">Out of Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {analytics.outOfStock}
            </div>
          </CardContent>
        </Card>

      </div>

      {/* LOW STOCK WARNING */}

      {lowStockItems.length > 0 && (

        <Card className="mb-6 border-warning bg-warning/10">

          <CardContent className="p-4">

            <div className="flex items-center gap-2 text-warning">

              <AlertTriangle className="h-5 w-5" />

              <span className="font-medium">
                {lowStockItems.length} item(s) running low on stock
              </span>

            </div>

          </CardContent>

        </Card>

      )}

      {/* INVENTORY TABLE */}

      <Card>

        <CardContent className="p-0">

          <Table>

            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Min Qty</TableHead>
                <TableHead>Unit</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Last Restocked</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>

              {filteredInventory.map(item => (

                <TableRow key={item.id}>

                  <TableCell className="font-medium">
                    {item.name}
                  </TableCell>

                  <TableCell>{item.category}</TableCell>

                  <TableCell>{item.description || '-'}</TableCell>

                  <TableCell>

                    <span
                      className={cn(
                        item.quantity === 0 && 'text-red-600 font-medium',
                        item.quantity > 0 && item.quantity <= item.minQuantity && 'text-yellow-600 font-medium'
                      )}
                    >
                      {item.quantity}
                    </span>

                  </TableCell>

                  <TableCell>{item.minQuantity}</TableCell>

                  <TableCell>{item.unit}</TableCell>

                  <TableCell>{item.vendor}</TableCell>

                  <TableCell>{item.lastRestocked}</TableCell>

                  <TableCell>

                    <div className="flex gap-2">

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openEditDialog(item)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>

                    </div>

                  </TableCell>

                </TableRow>

              ))}

            </TableBody>

          </Table>

        </CardContent>

      </Card>

      {/* ADD / EDIT DIALOG */}

      <Dialog open={isAddItemDialogOpen} onOpenChange={setIsAddItemDialogOpen}>

        <DialogContent className="max-w-md">

          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Item' : 'Add Item'}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">

            <Input
              placeholder="Item name"
              value={itemForm.name}
              onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
            />

            <Textarea
              placeholder="Description"
              value={itemForm.description}
              onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })}
            />

            <div className="grid grid-cols-2 gap-4">

              <Input
                type="number"
                placeholder="Quantity"
                value={itemForm.quantity}
                onChange={(e) => setItemForm({ ...itemForm, quantity: e.target.value })}
              />

              <Input
                type="number"
                placeholder="Min quantity"
                value={itemForm.minQuantity}
                onChange={(e) => setItemForm({ ...itemForm, minQuantity: e.target.value })}
              />

            </div>

            <Input
              placeholder="Vendor"
              value={itemForm.vendor}
              onChange={(e) => setItemForm({ ...itemForm, vendor: e.target.value })}
            />

            <div className="flex justify-end gap-2">

              <Button
                variant="outline"
                onClick={() => setIsAddItemDialogOpen(false)}
              >
                Cancel
              </Button>

              <Button onClick={handleSaveItem}>
                {editingItem ? 'Update' : 'Add'}
              </Button>

            </div>

          </div>

        </DialogContent>

      </Dialog>

    </DashboardLayout>
  );
};

export default Inventory;