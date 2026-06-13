export interface LoginDTO {
    email : string,
    password : string
}

export interface LoginResult {
    user : {
        id: string,
        name: string,
        email : string,
    },
    accessToken : string,
    refreshToken : string
}