import {API_URL} from "smg/shared/constants";
import {DetailResponse, Response} from "smg/models/animal";

export async function getAnimals(): Promise<Response> {
    return fetch(API_URL).then((res) => res.json())
}

export async function getAnimalDetails(dogId: string): Promise<DetailResponse> {
    return fetch(API_URL + `/${dogId}`).then((res) => res.json())
}
