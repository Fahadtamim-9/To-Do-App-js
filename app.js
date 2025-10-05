document.getElementById('registerForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
  
    let users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.find(user => user.email === email)) {
      alert('Email already exists!');
      return;                                                       // for registration page 
    }
  
    users.push({ fullName, email, password, todos: [] });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration successful!'); 
    window.location.href = 'login.html';
  });
  
  
  document.getElementById('loginForm')?.addEventListener('submit', function(e) {  
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
  
    let users = JSON.parse(localStorage.getItem('users')) || [];                          // for login page 
    let user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      alert('Invalid credentials!');
      return;
    } 
  
    localStorage.setItem('loggedInUser', email);
    window.location.href = 'home.html';
  });
  
  // This is for Home Page
  window.onload = function() {
    if (window.location.pathname.includes('home.html')) {
      const email = localStorage.getItem('loggedInUser');
      if (!email) {
        window.location.href = 'login.html';
        return;
      }
  
      const users = JSON.parse(localStorage.getItem('users'));
      const currentUser = users.find(u => u.email === email);
      document.getElementById('userDisplay').innerText = currentUser.fullName;
  
      renderTasks(currentUser.todos);
  
      window.addTask = function() {
        const task = document.getElementById('taskInput').value;
        if (!task) return;
  
        currentUser.todos.push(task);
        updateUsers(users);
        renderTasks(currentUser.todos);
        document.getElementById('taskInput').value = '';
      };
  
      window.deleteTask = function(index) {
        currentUser.todos.splice(index, 1);
        updateUsers(users);
        renderTasks(currentUser.todos);
      };
    }
  };
  
  function renderTasks(tasks) {
    const list = document.getElementById('taskList');
    list.innerHTML = '';
    tasks.forEach((task, index) => {
      list.innerHTML += `
        <li class="list-group-item d-flex justify-content-between">
          ${task}
          <button class="btn btn-sm btn-danger" onclick="deleteTask(${index})">Delete</button>
        </li>`;
    });
  }

  
  function updateUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
  }
  

  function logout() {
    localStorage.removeItem('loggedInUser');     // for logout page 
    window.location.href = 'login.html';
  }    