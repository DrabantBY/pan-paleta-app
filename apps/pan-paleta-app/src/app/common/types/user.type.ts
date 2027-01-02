export namespace User {
  export interface BodyDto {
    id: string;
    name: string;
    email: string;
  }

  export interface AuthDto {
    email: string;
    password: string;
  }
}
