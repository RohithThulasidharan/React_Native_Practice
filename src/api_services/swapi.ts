import React from "react";
import { SWError, StarWarsPeopleResponse, StarWarsPerson, isStarWarsPerson } from "../models/movie";
import { STAR_WARS_API } from "../config/apiConfig";

export async function fetchStarWarsPeople(signal: AbortSignal): Promise<StarWarsPerson[]> {
    console.log("About to call fetch Star Wars people from swapi.ts");
    const res = await fetch(`${STAR_WARS_API}people/`, { signal: signal });
    console.log(`Response: ${res}`);

    if (!res.ok) throw new Error('Failed to fetch Star Wars people');

    const data = (await res.json()) as StarWarsPeopleResponse;

    if (
        typeof data !== 'object' ||
        data === null ||
        !Array.isArray(data.results)
    ) {
        throw new Error('Unexpected Response')
    }

    if (data.results.length === 0) {
        const err = new SWError('No people');
        err.name = "EmptyResult";
        throw err;
    }

    const validated = data.results.filter(isStarWarsPerson);

    return validated;
}

/*


type ResPonseMode = {
data:{}
hasError:boolean
error:
errorCOde:
message:
metaData:{}

}
----
if(resp.data) => ResPonseMode(data)

else = parse Error  >> ResPonseMode(resp)





*/