// Use case akan mengorkestrasikan atau memandori repository dan service
// yang digunakan agar aksi tersebut berhasil dilakukan. Ketika melakukan pengujian,
// tentu kita harus fokus menguji fungsi utama dari sistem yang diuji (SUT)

const RegisterUser = require("../../Domains/users/entities/RegisterUser");

class AddUserUseCase {
  constructor({ userRepository, passwordHash }) {
    this._userRepository = userRepository;
    this._passwordHash = passwordHash;
  }

  async execute(useCasePayload) {
    const registerUser = new RegisterUser(useCasePayload);
    await this._userRepository.verifyAvailableUsername(registerUser.username);
    registerUser.password = await this._passwordHash.hash(
      registerUser.password
    );
    return this._userRepository.addUser(registerUser);
  }
}

module.exports = AddUserUseCase;
