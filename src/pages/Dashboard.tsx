import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, DollarSign, PartyPopper, Plus, Users, Trash2, Edit3, Check, X } from 'lucide-react';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useState, useEffect } from 'react';

export const Dashboard = () => {

  const API_BASE = "http://localhost:5000/api";

  const [stats, setStats] = useState<any>({
    totalBookings: 0,
    bookingsGrowth: 0,
    monthlyRevenue: 0,
    revenueGrowth: 0,
    activeEvents: 0,
    eventsGrowth: 0,
    totalClients: 0,
    clientsGrowth: 0
  });

  const [bookings, setBookings] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);

  const [newTask, setNewTask] = useState('');
  const [editingTask, setEditingTask] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  /* ---------------- API CALLS ---------------- */

  const fetchStats = async () => {
    const res = await fetch(`${API_BASE}/dashboard/stats`);
    const data = await res.json();
    setStats(data);
  };

  const fetchBookings = async () => {
    const res = await fetch(`${API_BASE}/bookings/upcoming`);
    const data = await res.json();
    setBookings(data);
  };

  const fetchTasks = async () => {
    const res = await fetch(`${API_BASE}/tasks`);
    const data = await res.json();
    setTasks(data);
  };

  const createTask = async (title: string) => {
    await fetch(`${API_BASE}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        assignedTo: "You",
        dueDate: new Date().toISOString(),
        status: "pending",
        priority: "medium"
      })
    });

    fetchTasks();
  };

  const updateTask = async (id: string, data: any) => {
    await fetch(`${API_BASE}/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    fetchTasks();
  };

  const softDeleteTask = async (id: string) => {
    await fetch(`${API_BASE}/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isDeleted: true })
    });

    fetchTasks();
  };

  useEffect(() => {
    fetchStats();
    fetchBookings();
    fetchTasks();
  }, []);

  /* ---------------- TASK FUNCTIONS ---------------- */

  const toggleTask = (task: any) => {
    updateTask(task.id, { completed: !task.completed });
  };

  const deleteTask = (taskId: string) => {
    softDeleteTask(taskId);
  };

  const addTask = () => {
    if (!newTask.trim()) return;
    createTask(newTask.trim());
    setNewTask('');
  };

  const startEdit = (taskId: string, currentTitle: string) => {
    setEditingTask(taskId);
    setEditText(currentTitle);
  };

  const saveEdit = () => {
    if (!editText.trim() || !editingTask) return;

    updateTask(editingTask, { title: editText.trim() });

    setEditingTask(null);
    setEditText('');
  };

  const cancelEdit = () => {
    setEditingTask(null);
    setEditText('');
  };

  return (
    <DashboardLayout>

      <div className="space-y-6">

        {/* Header */}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back! Here's your business overview.
            </p>
          </div>

          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Booking
          </Button>

        </div>

        {/* Stats */}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

          <StatCard
            title="Total Bookings"
            value={stats.totalBookings}
            icon={Calendar}
            trend={stats.bookingsGrowth}
            trendLabel="from last month"
          />

          <StatCard
            title="Monthly Revenue"
            value={`₹${stats.monthlyRevenue.toLocaleString()}`}
            icon={DollarSign}
            trend={stats.revenueGrowth}
            trendLabel="from last month"
          />

          <StatCard
            title="Active Events"
            value={stats.activeEvents}
            icon={PartyPopper}
            trend={stats.eventsGrowth}
            trendLabel="from last month"
          />

          <StatCard
            title="Total Clients"
            value={stats.totalClients}
            icon={Users}
            trend={stats.clientsGrowth}
            trendLabel="from last month"
          />

        </div>

        {/* Content Grid */}

        <div className="grid gap-6 lg:grid-cols-2">

          {/* Upcoming Bookings */}

          <Card>

            <CardHeader>
              <CardTitle>Upcoming Bookings</CardTitle>
            </CardHeader>

            <CardContent>

              <div className="space-y-4">

                {bookings.map((booking: any) => (

                  <div
                    key={booking.id}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  >

                    <div>
                      <p className="font-medium">{booking.clientName}</p>
                      <p className="text-sm text-muted-foreground">
                        {booking.eventType} • {booking.venueName}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {booking.date}
                      </p>
                    </div>

                    <StatusBadge status={booking.status} />

                  </div>

                ))}

              </div>

            </CardContent>

          </Card>

          {/* Tasks */}

          <Card>

            <CardHeader className="flex flex-row items-center justify-between">

              <CardTitle>Event Tasks</CardTitle>

              <div className="flex gap-2">

                <Input
                  placeholder="Add task..."
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addTask()}
                  className="w-40"
                />

                <Button size="sm" onClick={addTask}>
                  <Plus className="h-4 w-4" />
                </Button>

              </div>

            </CardHeader>

            <CardContent>

              <div className="space-y-4">

                {tasks.map((task: any) => (

                  <div
                    key={task.id}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg group"
                  >

                    <div className="flex items-center gap-3 flex-1">

                      <Checkbox
                        checked={task.completed}
                        onCheckedChange={() => toggleTask(task)}
                      />

                      <div className="flex-1">

                        {editingTask === task.id ? (

                          <div className="flex gap-2">

                            <Input
                              value={editText}
                              onChange={(e) => setEditText(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') saveEdit();
                                if (e.key === 'Escape') cancelEdit();
                              }}
                              className="h-8"
                              autoFocus
                            />

                            <Button size="sm" variant="ghost" onClick={saveEdit}>
                              <Check className="h-4 w-4 text-green-600" />
                            </Button>

                            <Button size="sm" variant="ghost" onClick={cancelEdit}>
                              <X className="h-4 w-4 text-red-600" />
                            </Button>

                          </div>

                        ) : (

                          <>
                            <p className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                              {task.title}
                            </p>

                            <p className="text-sm text-muted-foreground">
                              Assigned to: {task.assignedTo}
                            </p>

                          </>

                        )}

                      </div>

                    </div>

                    <div className="flex items-center gap-2">

                      <StatusBadge status={task.status} />
                      <StatusBadge status={task.priority} />

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => startEdit(task.id, task.title)}
                        disabled={editingTask !== null}
                      >
                        <Edit3 className="h-4 w-4" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteTask(task.id)}
                        disabled={editingTask !== null}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>

                    </div>

                  </div>

                ))}

                {tasks.length === 0 && (
                  <p className="text-center text-muted-foreground py-4">
                    No tasks yet. Add one above!
                  </p>
                )}

              </div>

            </CardContent>

          </Card>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default Dashboard;