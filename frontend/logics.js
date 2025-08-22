export async function handlelike(videoid,token){
    const res= await fetch(`/video/${videoid}/like`,{
        method:'POST',
        headers:{
            "authorization":`Bearer ${token}`
        }
    })
    const response = res.json();
    if(res.ok){
        alert('liked Successfully')
    }else{
        alert("Like failed");
    }
}

export async function handledislike(videoid, token) {
  const res = await fetch(`/video/${videoid}/dislike`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  if (res.ok) {
    alert("Disliked successfully");
  } else {
    alert("Dislike failed");
  }
}

export async function subscribe(targetuserid,token){
     const res= await fetch(`/subscription/${targetuserid}/subscribe`,{
      method:'POST',
      headers:{
        "Authorization":`Bearer ${token}`
      }
     })
     if(res.ok){
      alert('subscribed successfully')
     }else{
      alert('subscription failed')
     }

}

export async function unsubscribe(targetuserid,token){
     const res= await fetch(`/subscription/${targetuserid}/unsubscribe`,{
      method:'POST',
      headers:{
        "Authorization":`Bearer ${token}`
      }
     })
     if(res.ok){
      alert('unsubscribed successfully')
     }else{
      alert('subscription process failed')
     }

}