import { useEffect, useState, type Dispatch, type SetStateAction} from "react";


type UseSessionStorage<T> = [
    item: T | null,
    setItem: Dispatch<SetStateAction<T | null>>
]

function useSessionStorage<T>(key: string, defaultData: T | null = null): UseSessionStorage<T>{

    const [item, setItem] = useState<T | null>(() => {
        const data = sessionStorage.getItem(key);
        if (data)
            return JSON.parse(data);
        sessionStorage.setItem(key, JSON.stringify(defaultData));
        return defaultData;
    });


    useEffect(() => {
        sessionStorage.setItem(key, JSON.stringify(item));
    }, [item]);

    return [ item, setItem ];
}

export default useSessionStorage;