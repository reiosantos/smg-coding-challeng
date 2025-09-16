"use client"

import {useCallback, useEffect, useState} from "react";
import {Animal, DetailResponse, Response} from "smg/models/animal";
import {getAnimalDetails, getAnimals} from "smg/services/api";
import {Detail} from "smg/app/listing/detail";

export default function AnimalListing() {
    const [data, setData] = useState<Animal[]>([])
    const [filteredData, setFilteredData] = useState<Animal[]>([])
    const [search, setSearch] = useState<string>('')
    const [selected, setSelected] = useState<Animal | null>(null)

    useEffect(() => {
        getAnimals().then((data: Response) => {
            setData(data.data)
            setFilteredData(data.data)
        })
    }, [])

    const searchAnimals = useCallback(() => {
        // # Current Dogs API does not support searching, so we will have to do it manually here
        const sch = search.trim().toLowerCase();
        setFilteredData(data.filter(item => {
            return item.attributes.name.toLowerCase().includes(sch) || item.attributes.description.toLowerCase().includes(sch) || item.type.toLowerCase().includes(sch)
        }))
    }, [data, search])

    useEffect(() => {
        searchAnimals()
    }, [search, searchAnimals])

    const showDetails = (id: string) => () => {
        getAnimalDetails(id).then((res: DetailResponse) => setSelected(res.data))
    }

    return (
        <>
            <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
                <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start w-full">
                    <div className="relative w-full">
                        <input value={search} onChange={e => setSearch(e.target.value)} type="search" id="search-dropdown" className="block p-2.5 w-full z-20 text-sm text-gray-900 bg-gray-50 rounded-e-lg rounded-s-gray-100 rounded-s-2 border border-gray-300 focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:border-green-500" placeholder="Search"/>
                        <button onClick={searchAnimals} type="submit" className="absolute top-0 end-0 p-2.5 h-full text-sm font-medium text-white bg-green-700 rounded-e-lg border border-green-700 hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-green-300 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800">
                            <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                            </svg>
                        </button>
                    </div>

                    <div className="w-full">
                        <div className="flex flex-row gap-2 justify-between items-center mb-5">
                            <div className="flex flex-col gap-2">
                                <h3 className="text-lg font-bold">Animals</h3>
                                <h5>A list of all the dogs in your account including their name, type, weight and relationships.</h5>
                            </div>
                            <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-2 rounded">
                                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd"></path></svg>
                            </button>
                        </div>
                        <table className="table-auto min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead className="bg-gray-50 dark:bg-gray-800">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Name</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">type</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Description</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Action</th>
                            </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                            {filteredData.map((item) => (
                                <tr key={item.id} onClick={showDetails(item.id)} className="hover:bg-gray-50 dark:hover:bg-gray-800 hover:cursor-pointer">
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">{item.attributes.name}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">{item.type}</td>
                                    <td className="px-4 py-4 whitespace-pre-wrap text-sm text-gray-900 dark:text-gray-100">{item.attributes.description}</td>
                                    <td className="px-4 py-4 text-ellipsis text-sm text-gray-900 dark:text-gray-100 flex flex-row gap-1">
                                        <button
                                            className="flex items-center justify-center space-x-2 px-2 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"/></svg>
                                        </button>

                                        <button
                                            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-2 rounded flex items-center">
                                            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </main>
            </div>

            { selected ? <Detail animal={selected} onClose={() => setSelected(null)} /> : null}
        </>
    );
}

