<template>
  <div class="page-container">
    <div class="signup-box">
      <div class="signup-container">
        <h1>Create Account</h1>
        <p>Fill in the details below to register your account.</p>
      </div>

      <form @submit.prevent="signup">
        <label for="fname">First Name</label>
        <input v-model="form.fname" placeholder="First Name" required />

        <label for="lname">Last Name</label>
        <input v-model="form.lname" placeholder="Last Name" required />

        <label for="username">Username</label>
        <input v-model="form.username" placeholder="Username" required />

        <label for="password">Password</label>
        <input v-model="form.password" type="password" placeholder="Password" required />

        <label for="role">Role</label>
        <select v-model="form.role">
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <label for="avatar">Avatar</label>
        <input type="file" @change="handleFile" />

        <button type="submit">Sign Up</button>

        <p>
          Already have an account? 
          <router-link to="/login">Login here</router-link>.
        </p>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: "SignUp",
  data() {
    return {
      form: {
        fname: '',
        lname: '',
        username: '',
        password: '',
        avatar: null,
        role: 'user',
      },
    };
  },
  methods: {
    handleFile(event) {
      this.form.avatar = event.target.files[0];
    },
    async signup() {
      const formData = new FormData();
      Object.keys(this.form).forEach(key => {
        if (this.form[key]) formData.append(key, this.form[key]);
      });

      try {
        const res = await fetch('http://localhost:3000/signup', {
          method: 'POST',
          body: formData,
        });

        if (res.ok) {
          this.form = {
            fname: '',
            lname: '',
            username: '',
            password: '',
            avatar: null,
            role: 'user',
          };
          alert('Signup successful!');
        } else {
          const error = await res.json();
          alert('Signup failed: ' + (error.message || 'Unknown error'));
        }
      } catch (err) {
        console.error('Error during signup:', err);
        alert('Error connecting to server');
      }
    },
  },
};
</script>

<style scoped>
.page-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #a0e9fd, #b6e3c9);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.signup-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 25px;
}

.signup-container {
  text-align: center;
  padding: 25px 30px;
  background-color: #ffffff;
  border-radius: 15px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  width: 100%;
  max-width: 480px;
}

.signup-container h1 {
  color: #26f1da;
  font-size: 28px;
  margin-bottom: 10px;
}

.signup-container p {
  color: #886060;
  font-size: 15px;
  margin-bottom: 0;
}

form {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 20px;
  background-color: #f7f7f7;
  border-radius: 12px;
  width: 100%;
}

label {
  font-weight: bold;
  color: #004d40;
  margin-bottom: 5px;
}

input, select {
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #b7ddda;
  width: 100%;
  box-sizing: border-box;
  font-size: 15px;
  transition: border 0.3s;
}

input:focus, select:focus {
  outline: none;
  border-color: #26a69a;
}

button {
  padding: 12px;
  background: linear-gradient(135deg, #26c6da, #00acc1);
  color: #dabfbf;
  font-weight: bold;
  font-size: 16px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.3s ease, transform 0.2s;
}

button:hover {
  background: linear-gradient(135deg, #00bcd4, #00838f);
  transform: translateY(-2px);
}

p {
  font-size: 14px;
  color: #004d40;
  text-align: center;
}

p a {
  color: #00796b;
  font-weight: bold;
  text-decoration: none;
}

p a:hover {
  text-decoration: underline;
}
</style>
