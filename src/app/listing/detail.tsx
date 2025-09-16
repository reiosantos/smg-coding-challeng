import {Animal} from "smg/models/animal";

export function Detail({animal, onClose}: { animal: Animal, onClose: () => void }) {

    return (
        <div id="detail-drawer" className="fixed overflow-hidden z-10">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose}></div>
                <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
                    <div className="relative w-96">
                        <div className="h-full flex flex-col py-6 bg-white shadow-xl overflow-y-scroll">
                            <div className="px-4 sm:px-6">
                                <div className="flex items-start justify-between">
                                    <h2 id="detail-name" className="text-lg font-medium text-gray-900">{animal.attributes.name}</h2>
                                    <button onClick={onClose} className="rounded-md text-gray-400 hover:text-gray-500 focus:outline-none">
                                        <span className="sr-only">Close panel</span>
                                        <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <div className="mt-6 relative flex-1 px-4 sm:px-6">
                                <div className="flex flex-col space-y-4">
                                    <div>
                                        <h3 className="font-medium text-gray-900">Type</h3>
                                        <p className="mt-1 text-sm text-gray-500">{animal.type}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-gray-900">Description</h3>
                                        <p className="mt-1 text-sm text-gray-500">{animal.attributes.description}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-gray-900">Life (years)</h3>
                                        <p className="mt-1 text-sm text-gray-500">Min: {animal.attributes.life.min}</p>
                                        <p className="mt-1 text-sm text-gray-500">Max: {animal.attributes.life.max}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-gray-900">Male Weight (kg)</h3>
                                        <p className="mt-1 text-sm text-gray-500">Min: {animal.attributes.male_weight.min}</p>
                                        <p className="mt-1 text-sm text-gray-500">Max: {animal.attributes.male_weight.max}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-gray-900">Female Weight (kg)</h3>
                                        <p className="mt-1 text-sm text-gray-500">Min: {animal.attributes.female_weight.min}</p>
                                        <p className="mt-1 text-sm text-gray-500">Max: {animal.attributes.female_weight.max}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
