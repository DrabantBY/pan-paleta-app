export namespace User {
  export interface BodyDto {
    id: string;
    name: string;
    email: string;
  }

  export interface SignupDto {
    email: string;
    password: string;
  }
}
