import React,{useEffect, useState} from 'react'

function Post() {
    const [posts,setPosts]=useState([])
    useEffect(()=>{
        fetch("https://dummyjson.com/recipes")
        .then((res)=>res.json())
        .then((data)=>setPosts(data.recipes))
        setPosts(data)
        setisL(false)
        
    },[])
  return (
    <>
    {isL?(
        <h2>Loading.....</h2>
    ):(
        <>
    {posts.map((posts,i)=>
    {
        return(
        <div>
            <img src={item.image} height={100}/>
            <h2>{item.name}</h2>
        </div>
    
     )
    })}
    </>
)
}
    </>

  )
}

export default Post