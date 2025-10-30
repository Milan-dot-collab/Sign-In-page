    const container = document.querySelector('.container');
    const toggleBtn = document.getElementById('toggleBtn');
    let isActive = false;

    toggleBtn.addEventListener('click', () => {
      isActive = !isActive;
      container.classList.toggle('active');
      toggleBtn.textContent = isActive ? 'Sign In' : 'Sign Up';
      document.querySelector('.toggle-box h1').textContent = isActive
        ? 'Welcome, Dear!'
        : 'Hello, Dear!';
      document.querySelector('.toggle-box p').textContent = isActive
        ? 'Kindly input your personal details to authenticate and gain access to the full rnage of feature and function  alities on the plateform. '
        : 'kindly complete your registration with the necessary personal details to gain access to all site functionalities.';
    });