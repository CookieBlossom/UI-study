<script setup lang="ts">
import bg from '../../assets/spider2.jpg'
</script>
<template>
  <div class="page">
    <div class="background" :style="{ backgroundImage: `url(${bg})`}"></div>
    <div class="overlay"></div>
    <header class="navbar">
      <div class="nav-content">
        <div class="logo"> Logo </div>
        <nav>
          <ul class="nav-menu">
            <li>Home</li>
            <li>Products</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </nav>
      </div>
    </header>
    <main class="content">
      <div class="login-card">
        <button class="close-btn">x</button>
        <h2>Login to Your Account</h2>

        <form class="login-form">
          <div class="input-group">
            <input type="email" placeholder="Email" required />
          </div>
          <div class="input-group">
            <input type="password" placeholder="Password" required />
          </div>

          <div class="options">
            <label>
              <input type="checkbox"/>
              Remember Me 
            </label>
            <a href="#">Forgot Password?</a>
          </div>
          <button type="submit" class="login-btn">Login</button>
        </form>

        <p class="register-link">
          Don't have an account? 
          <a href="#">Sign up</a>
        </p>
      </div>
    </main>
  </div>
</template>
<style scoped>
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  .page {
    height: 100vh;
    display: flex;
    flex-direction: column;
    border: none;
  }
  .background {
    position: fixed;
    inset: 0;
    background-size: cover;
    background-position: center;
    z-index: -1;
  }
  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: -1;
  }
  .navbar{
    width: 100%;
    color: white;
    z-index: 10;
    border: none;
  }
  .content{
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .login-card {
    display: flex;
    flex-direction: column;
    width: 300px;
    padding: 30px;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 16px;
    color: white;
  }
  .input-group {
    margin-bottom: 20px;
  }
  input {
    width: 100%;
    background: transparent;
    border: none;
    color: white;
    margin: 0;
  }
  button {
    border-radius: 5px;
    border: none;
    background: black;
    color: white;
  }

</style>