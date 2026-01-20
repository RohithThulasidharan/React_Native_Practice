export type StarWarsPerson = {
    name: string;
    gender: Gender;
    homeworld: string;
};

export enum Gender {
    Male = "male",
    Female = "female",
    NA = "n/a"
};

export type StarWarsPeopleResponse = {
    count: number;
    next: string | null;
    previous: string | null;
    results: StarWarsPerson[];
};

function isGender(value: unknown): value is Gender {
    return typeof value === "string" && Object.values(Gender).includes(value as Gender);
}

export function isStarWarsPerson(payload: unknown): payload is StarWarsPerson {
    if (typeof payload !== "object" || payload === null) {
        return false;
    }

    const person = payload as Record<string, unknown>;
    return (
        typeof person.name === "string" &&
        isGender(person.gender) &&
        typeof person.homeworld === "string"
    );
}

export class SWError extends Error { }
