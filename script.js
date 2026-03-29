async function searchUser(){

let username=document.getElementById("username").value

let res=await fetch("https://users.roblox.com/v1/usernames/users",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({"usernames":[username]})
})

let data=await res.json()

if(!data.data.length){
document.getElementById("profile").innerHTML="User not found"
return
}

let user=data.data[0]

// profile
let profile=await fetch("https://users.roblox.com/v1/users/"+user.id)
let profileData=await profile.json()

// friends
let friends=await fetch("https://friends.roblox.com/v1/users/"+user.id+"/friends/count")
let friendsData=await friends.json()

// followers
let followers=await fetch("https://friends.roblox.com/v1/users/"+user.id+"/followers/count")
let followersData=await followers.json()

// presence
let presence=await fetch("https://presence.roblox.com/v1/presence/users",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({"userIds":[user.id]})
})

let presenceData=await presence.json()

let status="Offline"
let game="Not in game"

if(presenceData.userPresences[0].userPresenceType==2){
status="In Game"
game="Playing now"
}

let avatar=`https://www.roblox.com/headshot-thumbnail/image?userId=${user.id}&width=150&height=150&format=png`

document.getElementById("profile").innerHTML=`

<div class="card">

<img src="${avatar}">

<h2>${profileData.name}</h2>

<p>ID: ${profileData.id}</p>

<p>Friends: ${friendsData.count}</p>

<p>Followers: ${followersData.count}</p>

<p>Status: ${status}</p>

<p>${game}</p>

</div>

`
}



async function findServers(){

let place=document.getElementById("placeid").value

let res=await fetch("https://games.roblox.com/v1/games/"+place+"/servers/Public?limit=10")

let data=await res.json()

let html=""

data.data.forEach(server=>{

html+=`

<div class="server">

<p>Server ID: ${server.id}</p>

<p>Players: ${server.playing} / ${server.maxPlayers}</p>

<a href="https://www.roblox.com/games/start?placeId=${place}&gameInstanceId=${server.id}" target="_blank">
Join Server
</a>

</div>

`

})

document.getElementById("servers").innerHTML=html

}