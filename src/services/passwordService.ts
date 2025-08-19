export default function generatePass() {
  let password: string = "";
  let characters: string = "@$#123456789abcdefghijABCDEFGHIJ";
  let passWordlength = 8;

  for (let index = 0; index < passWordlength; index++) {
    password += characters.charAt(
      Math.floor(Math.random() * characters.length)
    );
  }

  return password;
}
