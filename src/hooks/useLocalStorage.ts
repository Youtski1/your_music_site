import { useEffect, useState, type Dispatch, type SetStateAction } from "react";


type UseLoacalStorage<T> = [
    item: T | null,
    setItem: Dispatch<SetStateAction<T | null>>
];

function useLoacalStorage<T>(key: string, defaultData: T | null = null): UseLoacalStorage<T> {
    
    const [item, setItem] = useState<T | null>(() => {
        const data = localStorage.getItem(key);
        if (data) {
            return JSON.parse(data);
        }
        localStorage.setItem(key, JSON.stringify(defaultData));
        return null;
    });


    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(item));
    }, [item]);

    return [ item, setItem ];
};


export default useLoacalStorage;