const user = {
    name: 'Xolelwa',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN188N6eC1h9vB4VYOa0HWGu0xFaucU4bnYg&s',
    imageSize: 400,
  };
  
  export default function Profile() {
    return (
      <>
        <h1>{user.name}</h1>
        <img
          className="avatar"
          src={user.imageUrl}
          alt={'Photo of ' + user.name}
          style={{
            width: user.imageSize,
            height: user.imageSize,
            borderRadius: "50px",
          }}
        />
      </>
    );
  }
  