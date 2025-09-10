# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).

Run JSON WebServer: npx json-server --watch db.json --port 3004

Run Project: npm run dev

To insert into mongodb compass shell the original database for admin access do this:

1. Connect to localhost:27017

2. Copy and paste the following code into the shell:

use("myVueApp")  
db.users.insertMany([
  {
    "username": "admin",
    "password": "admin123",
    "role": "admin"
  },
  {
    "username": "rob",
    "password": "rob123",
    "role": "admin"
  }
])