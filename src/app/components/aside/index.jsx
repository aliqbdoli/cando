'use client'

import axios from "axios";
import { ClientPageRoot } from "next/dist/client/components/client-page";
import { useEffect, useState } from "react";

const Aside = () => {

    const [data, setData] = useState(false);

    useEffect(() => {
        axios.get('https://dummyjson.com/products')
            .then(data => {
                setData(data.data.products);
            }
            )
            .catch(err => { console.log('error') })
    }, []);
    return (
        <div className="m-5 bg-gray-300 rounded min-w-[20rem] flex flex-col gap-4">
           {data == false
            ?<div>Loading ...</div>
            :data.map((item,index)=> <p key={index}> {item.title}</p>)
            } 
           
        </div>
    );
}

export default Aside;