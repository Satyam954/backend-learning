export function getUser(req, res) {
  res.status(200).json({
    data: {
      name: "Satyam ",
      age: 20,
      email: "satyam@expample.com",
    },
  });
}

export function getUsers(req, res) {}

export function createUser(req, res) {}

export function updateUser(req, res) {}

export function deleteUser(req, res) {}

// export default {   default export
//   getUser, 
//   getUsers,
//   createUser,
//   updateUser,
//   deleteUser,
// };
