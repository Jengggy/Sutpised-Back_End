<template>
  <div class="dashboard">
    <h1>Welcome , {{ username }}</h1>
    <h2>User Management</h2>
   
    

      <table border="1" cellpadding="8">
        <thead>
          <tr>
            <th>No</th>
            <th>Full Name</th>
            <th>Username</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(user, index) in users" :key="user.id">
            <td>{{ index + 1 }}</td>
            <td v-if="editId !== user.id">{{ user.fname }} {{ user.lname }}</td>
            <td v-else>
              <input v-model="editForm.fname" placeholder="First Name" />
              <input v-model="editForm.lname" placeholder="Last Name" />
            </td>
            <td v-if="editId !== user.id">{{ user.username }}</td>
            <td v-else>
              <input v-model="editForm.username" placeholder="Username" />
            </td>
            <td>
              <button v-if="editId !== user.id" @click="startEdit(user)">Edit</button>
              <button v-else @click="saveEdit(user.id)">Save</button>
              <button v-if="editId === user.id" @click="cancelEdit">Cancel</button>
              <button @click="deleteUser(user.id)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
 
const router = useRouter();

const users = ref([]);
const editId = ref(null);
const editForm = ref({ fname: '', lname: '', username: '' });
const username = ref(localStorage.getItem('username') || '');

const token = localStorage.getItem('token');
if (!token) {
  router.push('/login'); // ถ้าไม่มี token ให้กลับไปหน้า login
}

const fetchUsers = async () => {
  try {
    const res = await fetch('http://localhost:3000/users', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) {
      throw new Error('Failed to fetch users');
    }
    users.value = await res.json();
  } catch (err) {
    alert('Please login again');
    localStorage.clear();
    router.push('/login');
  }
};

const startEdit = (user) => {
  editId.value = user.id;
  editForm.value = { ...user };
};

const cancelEdit = () => {
  editId.value = null;
  editForm.value = { fname: '', lname: '', username: '' };
};

const saveEdit = async (id) => {
  try {
    await fetch(`http://localhost:3000/users/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(editForm.value),
    });
    editId.value = null;
    fetchUsers();
  } catch (err) {
    alert('Failed to update user');
  }
};

const deleteUser = async (id) => {
  if (confirm('คุณต้องการลบ user นี้ใช่หรือไม่?')) {
    try {
      await fetch(`http://localhost:3000/users/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchUsers();
    } catch {
      alert('Failed to delete user');
    }
  }
};

const logout = () => {
  localStorage.clear();
  router.push('/login');
};

onMounted(fetchUsers);
</script>

<style scoped>
.dashboard {
  max-width: 1000px;
  margin: 40px auto;
  padding: 20px;
  background: linear-gradient(135deg, #a0e9fd, #b6e3c9);
  border-radius: 15px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

h1 {
  text-align: center;
  color: #26f1da;
  margin-bottom: 10px;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
  color: #004d40;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
  background-color: #f08181;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

thead {
  background-color: #26c6da;
  color: rgb(14, 0, 0);
}

th, td {
  padding: 12px 16px;
  border-bottom: 1px solid #ddd;
  text-align: left;
}

tr:hover {
  background-color: #00acc1;
  color: white;
}

button {
  margin: 0 4px;
  padding: 6px 12px;
  background: linear-gradient(135deg, #26c6da, #00acc1);
  border: none;
  color: #fff;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s, transform 0.2s;
}

button:hover {
  background: linear-gradient(135deg, #00bcd4, #00838f);
  transform: translateY(-2px);
}

input[type="text"] {
  padding: 6px 10px;
  width: 90%;
  border: 1px solid #b7ddda;
  border-radius: 6px;
  font-size: 14px;
}

@media (max-width: 768px) {
  .dashboard {
    padding: 15px;
  }

  table, thead, tbody, th, td, tr {
    display: block;
  }

  th {
    display: none;
  }

  td {
    position: relative;
    padding-left: 50%;
    text-align: right;
    margin-bottom: 12px;
  }

  td::before {
    position: absolute;
    left: 10px;
    top: 12px;
    white-space: nowrap;
    font-weight: bold;
    color: #004d40;
  }

  td:nth-of-type(1)::before { content: "#"; }
  td:nth-of-type(2)::before { content: "Full Name"; }
  td:nth-of-type(3)::before { content: "Username"; }
  td:nth-of-type(4)::before { content: "Actions"; }
}
</style>
