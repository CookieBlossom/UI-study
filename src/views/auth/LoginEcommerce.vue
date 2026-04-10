<script setup lang="ts">
import bg from '../../assets/spider2.jpg'
</script>
<template>
  <div class="page">
    <div class="background" :style="{backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(120,0,0,0.4)),url(${bg})`}"></div>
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
            <input type="email" required />
            <label >Email</label>
          </div>
          <div class="input-group">
            <input type="password" required />
            <label >Password</label>
          </div>

          <div class="options">
            <label class="checkbox">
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
  input {
    width: 100%;
    padding: 10px 5px;
    border: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.5);
    background: transparent;
    font-size: 16px;
    color: white;
    outline: none;
    margin: 0;
  }
  input:focus {
    border-bottom: 1px solid white;
  }
  input::placeholder {
    color: rgba(254, 254, 254, 0.7);
  }
  .input-group label{
    position: absolute;
    top: 50%;
    left: 5px;
    transform: translateY(-50%);
    color: rgba(255, 255, 255, 0.7);
    pointer-events: none;
    transition: all 0.3s;
  }
  .input-group input:focus + label,
  .input-group input:valid + label {
    top: -10px;
    font-size: 12px;
    color: white;
  }
  h2 {
    margin: 0;
    font-size: 22px;
  }
  button {
    margin: 0;
    font-size: 16px;
  }
  .close-btn {
    color: black;
    background-color: white;
    padding: 5px 10px;
    align-self: flex-end;
    border-radius: 50%;
    border: none;
    cursor: pointer;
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
    background-position: center;;
    z-index: -1;
  }
  .content{
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  /* Navbar */
  .navbar{
    width: 100%;
    color: white;
    z-index: 10;
    border: none;
    background: rgb(63 21 25 / 0%);
    backdrop-filter: blur(10px);
    border-radius: 0 0 20px 20px;
  }
  .nav-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
  }
  .nav-menu {
    display: flex;
    gap: clamp(15px, 4vw, 30px);
  }
  .nav-menu li {
    cursor: pointer;
    transition: opacity 0.3s;
  }
  .nav-menu li:hover {
    opacity: 0.7;
  }
  .login-card {
    display: flex;
    flex-direction: column;
    width: 320px;
    max-width: 90%;
    padding: 20px;
    gap: 20px;
    background: rgb(0 0 0 / 31%);
    backdrop-filter: blur(10px);
    border-radius: 16px;
    color: white;
  }
  .login-form {
    display: flex;
    flex-direction: column;
    gap: clamp(15px, 3vw, 25px);
  }
  .login-btn {
    background: linear-gradient(249deg, #300102, #4a2429);
    color: white;
    border-radius: 8px;
    border: none;
    padding: 10px;
  }

  .login-btn:hover {
    opacity: 0.9;
  }
  .input-group {
    position: relative;
  }
  .options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
  }
  .checkbox {
    display: flex;
    align-items: center;
    gap: 5px;
    text-wrap-mode: nowrap;
  }
</style>