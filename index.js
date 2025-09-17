require('dotenv').config();
const express=require('express')
const app=express()

const port =3000;

const githubdata={
    
  "login": "NayakRinku",
  "id": 101478810,
  "node_id": "U_kgDOBgxxmg",
  "avatar_url": "https://avatars.githubusercontent.com/u/101478810?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/NayakRinku",
  "html_url": "https://github.com/NayakRinku",
  "followers_url": "https://api.github.com/users/NayakRinku/followers",
  "following_url": "https://api.github.com/users/NayakRinku/following{/other_user}",
  "gists_url": "https://api.github.com/users/NayakRinku/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/NayakRinku/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/NayakRinku/subscriptions",
  "organizations_url": "https://api.github.com/users/NayakRinku/orgs",
  "repos_url": "https://api.github.com/users/NayakRinku/repos",
  "events_url": "https://api.github.com/users/NayakRinku/events{/privacy}",
  "received_events_url": "https://api.github.com/users/NayakRinku/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 4,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2022-03-12T20:28:53Z",
  "updated_at": "2023-04-25T17:15:49Z"
}

app.get('/',(req,res)=>{
    res.send('Hello Rinku from express course')
})

app.get('/rinku',(req,res)=>{

    res.send('This is  Rinks accont')
})
app.get('/nayak',(req,res)=>{

    res.send(`<h2>My name is nayak</h2>`)
})
app.get('/mydata',(req,res)=>{

    res.json(githubdata)
})

app.listen(process.env.PORT,()=>{

    console.log(` This is app listening port is ${process.env.PORT}`)
})
