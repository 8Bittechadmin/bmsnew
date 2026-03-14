import { useMemo, useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Leaf, Edit, Trash2, Eye } from 'lucide-react';

export const Catering = () => {

  const API_BASE = "http://localhost:5000/api";

  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [packages, setPackages] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>([]);

  const [isMenuItemDialogOpen, setIsMenuItemDialogOpen] = useState(false);
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);
  const [isPackageDialogOpen, setIsPackageDialogOpen] = useState(false);

  const [editingMenuItem, setEditingMenuItem] = useState<any>(null);
  const [editingPackage, setEditingPackage] = useState<any>(null);
  const [selectedPackage, setSelectedPackage] = useState<any>(null);

  const [menuItemForm, setMenuItemForm] = useState({
    name: '',
    category: '',
    description: '',
    price: '',
    isVegetarian: false
  });

  const [packageForm, setPackageForm] = useState({
    name: '',
    description: '',
    pricePerPerson: '',
    items: ''
  });

  const [newCategory, setNewCategory] = useState('');

  /* ---------------- API CALLS ---------------- */

  const fetchMenuItems = async () => {
    const res = await fetch(`${API_BASE}/menu-items`);
    const data = await res.json();
    setMenuItems(data);
  };

  const fetchPackages = async () => {
    const res = await fetch(`${API_BASE}/packages`);
    const data = await res.json();
    setPackages(data);
  };

  const fetchCategories = async () => {
    const res = await fetch(`${API_BASE}/categories`);
    const data = await res.json();
    setCategories(data.map((c:any)=>c.name));
  };

  const createMenuItem = async (data:any) => {
    await fetch(`${API_BASE}/menu-items`,{
      method:"POST",
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(data)
    });
    fetchMenuItems();
  };

  const updateMenuItem = async (id:string,data:any) => {
    await fetch(`${API_BASE}/menu-items/${id}`,{
      method:"PUT",
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(data)
    });
    fetchMenuItems();
  };

  const softDeleteMenuItem = async (id:string) => {
    await fetch(`${API_BASE}/menu-items/${id}`,{
      method:"PUT",
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({isDeleted:true})
    });
    fetchMenuItems();
  };

  const createPackage = async (data:any) => {
    await fetch(`${API_BASE}/packages`,{
      method:"POST",
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(data)
    });
    fetchPackages();
  };

  const updatePackage = async (id:string,data:any) => {
    await fetch(`${API_BASE}/packages/${id}`,{
      method:"PUT",
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(data)
    });
    fetchPackages();
  };

  const softDeletePackage = async (id:string) => {
    await fetch(`${API_BASE}/packages/${id}`,{
      method:"PUT",
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({isDeleted:true})
    });
    fetchPackages();
  };

  const createCategory = async (name:string) => {
    await fetch(`${API_BASE}/categories`,{
      method:"POST",
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({name})
    });
    fetchCategories();
  };

  useEffect(()=>{
    fetchMenuItems();
    fetchPackages();
    fetchCategories();
  },[]);

  /* ---------------- MENU ITEM ---------------- */

  const saveMenuItem = async () => {

    const item = {
      name: menuItemForm.name,
      category: menuItemForm.category,
      description: menuItemForm.description,
      price: parseFloat(menuItemForm.price),
      isVegetarian: menuItemForm.isVegetarian
    };

    if(editingMenuItem){
      await updateMenuItem(editingMenuItem.id,item);
    }else{
      await createMenuItem(item);
    }

    setIsMenuItemDialogOpen(false);
    setEditingMenuItem(null);
  };

  const deleteMenuItem = (id:string)=>{
    if(confirm("Delete menu item?")){
      softDeleteMenuItem(id);
    }
  };

  /* ---------------- PACKAGE ---------------- */

  const savePackage = async () => {

    const pkg = {
      name: packageForm.name,
      description: packageForm.description,
      pricePerPerson: parseFloat(packageForm.pricePerPerson),
      items: packageForm.items.split(',').map(i=>i.trim())
    };

    if(editingPackage){
      await updatePackage(editingPackage.id,pkg);
    }else{
      await createPackage(pkg);
    }

    setIsPackageDialogOpen(false);
    setEditingPackage(null);
  };

  const deletePackage = (id:string)=>{
    if(confirm("Delete package?")){
      softDeletePackage(id);
    }
  };

  /* ---------------- CATEGORY ---------------- */

  const addCategory = async ()=>{
    if(!newCategory.trim()) return;
    await createCategory(newCategory);
    setNewCategory('');
    setIsCategoryDialogOpen(false);
  };

  const menuCategories = useMemo(()=>categories,[categories]);

  return (
    <DashboardLayout>

      <PageHeader
        title="Catering"
        description="Manage menus and catering packages"
        actions={
          <div className="flex gap-2">
            <Button onClick={()=>{setEditingMenuItem(null);setIsMenuItemDialogOpen(true);}}>
              <Plus className="h-4 w-4 mr-2" />
              Add Item
            </Button>

            <Button variant="outline" onClick={()=>setIsCategoryDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Category
            </Button>
          </div>
        }
      />

      <Tabs defaultValue="menu" className="space-y-4">

        <TabsList>
          <TabsTrigger value="menu">Menu Items</TabsTrigger>
          <TabsTrigger value="packages">Packages</TabsTrigger>
        </TabsList>

        {/* MENU ITEMS */}

        <TabsContent value="menu">

          <Card>
            <CardContent className="p-0">

              <Table>

                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>

                  {menuItems.map((item)=>(
                    <TableRow key={item.id}>

                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>{item.description}</TableCell>
                      <TableCell>₹{item.price}</TableCell>

                      <TableCell>
                        {item.isVegetarian && (
                          <span className="flex items-center text-green-600 gap-1">
                            <Leaf className="h-4 w-4"/>
                            Veg
                          </span>
                        )}
                      </TableCell>

                      <TableCell className="flex gap-2">

                        <Button variant="ghost" size="sm" onClick={()=>{setEditingMenuItem(item);setIsMenuItemDialogOpen(true);}}>
                          <Edit className="h-4 w-4"/>
                        </Button>

                        <Button variant="ghost" size="sm" onClick={()=>deleteMenuItem(item.id)}>
                          <Trash2 className="h-4 w-4"/>
                        </Button>

                      </TableCell>

                    </TableRow>
                  ))}

                </TableBody>

              </Table>

            </CardContent>
          </Card>

        </TabsContent>

        {/* PACKAGES */}

        <TabsContent value="packages">

          <div className="flex justify-between mb-4">
            <div className="text-sm text-muted-foreground">
              Create or update catering packages
            </div>

            <Button onClick={()=>{setEditingPackage(null);setIsPackageDialogOpen(true);}}>
              <Plus className="h-4 w-4 mr-2"/>
              Add Package
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {packages.map(pkg=>(
              <Card key={pkg.id}>

                <CardHeader>
                  <CardTitle>{pkg.name}</CardTitle>

                  <div className="flex gap-2">

                    <Button variant="ghost" size="sm" onClick={()=>setSelectedPackage(pkg)}>
                      <Eye className="h-4 w-4"/>
                    </Button>

                    <Button variant="ghost" size="sm" onClick={()=>{setEditingPackage(pkg);setIsPackageDialogOpen(true);}}>
                      <Edit className="h-4 w-4"/>
                    </Button>

                    <Button variant="ghost" size="sm" onClick={()=>deletePackage(pkg.id)}>
                      <Trash2 className="h-4 w-4"/>
                    </Button>

                  </div>
                </CardHeader>

                <CardContent>

                  <p className="text-muted-foreground">{pkg.description}</p>

                  <ul className="mt-3 text-sm space-y-1">
                    {pkg.items.map((i:any)=>(
                      <li key={i}>• {i}</li>
                    ))}
                  </ul>

                  <p className="text-xl font-bold mt-4">
                    ₹{pkg.pricePerPerson}/person
                  </p>

                </CardContent>

              </Card>
            ))}

          </div>

        </TabsContent>

      </Tabs>

    </DashboardLayout>
  );
};

export default Catering;