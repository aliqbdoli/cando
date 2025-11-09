'use client'

import axios from "axios";
import { useEffect, useState } from "react";

const ClientComponent = () =>
{
    const [value,setValue]= useState(false);

    useEffect( ()=>
    {
        axios.get('https://api.escuelajs.co/api/v1/products') .then((data)=>{ setValue(data.data)}) 
        .catch((errr)=>{ console.log("error")})

    },[]);

    return(
    
        value == false ? <div>Loading...</div> : value[0].title 

    );
}

export default ClientComponent;