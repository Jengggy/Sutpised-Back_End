<template>
  <div class="container">
    <h1>{{ username }}'s Gallery</h1>
    <div class="card-grid">
      <div class="card" v-for="item in items" :key="item.id">
        <img :src="item.image" alt="Thumbnail" />
        <div class="card-body">
          <h2>{{ item.title }}</h2>
          <p>{{ item.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const username = ref(localStorage.getItem('username') || 'User');
const items = [
  {
    id: 1,
    title: 'Sunrise Over Lake',
    description: 'Peaceful morning at the lake with golden sunrise.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=60',
  },
  {
    id: 2,
    title: 'Green Forest Path',
    description: 'A serene walkway through lush green forest.',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60',
  },
  {
    id: 3,
    title: 'Mountain Landscape',
    description: 'Snow-capped mountains under a clear blue sky.',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60',
  },
  {
    id: 4,
    title: 'Tropical Beach',
    description: 'Turquoise waters and palm trees at a tropical paradise.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60',
  },
  {
    id: 5,
    title: 'Desert Sunset',
    description: 'Golden sand dunes under a colorful sunset.',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60',
  },
  {
    id: 6,
    title: 'City Skyline',
    description: 'Bright lights of the city at night.',
    image: 'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=800&q=60',
  },
];
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

h1 {
  text-align: center;
  margin-bottom: 2rem;
  font-size: 2rem;
  color: #26f1da;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.card {
  background: linear-gradient(135deg, #a0e9fd, #b6e3c9);
  border-radius: 15px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.1);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
}

.card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-bottom: 2px solid #00acc1;
}

.card-body {
  padding: 1rem;
}

.card-body h2 {
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
  color: #004d40;
}

.card-body p {
  font-size: 0.95rem;
  color: #004d40;
}
</style>
