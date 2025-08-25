import React from "react";

function Team() {
  const team = [
    {
      name: "Charan Teja",
      role: "Full Stack Developer",
      photo: "/images/charan_photo.jpg", // 👈 put team photos in public/images folder
      roll_no: "2203031240205",
    },
    {
      name: "Mahesh Babu",
      role: "AI/ML Engineer",
      photo: "/images/mahesh.jpg",
      roll_no:"2203031240094",
    },
    {
      name: "Manogna",
      role: "UI/UX Designer",
      photo: "/images/manogna.jpg",
      roll_no:"2203031240193",
    },
    {
      name: "Bhargavi",
      role: "Data Scientist",
      photo: "/images/bhargavi.jpg",
      roll_no :"2203031240161"
    },
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">👨‍💻 Meet Our Team</h1>
      <div className="team-grid">
        {team.map((member, index) => (
          <div className="team-card" key={index}>
            <img src={member.photo} alt={member.name} className="team-photo" />
            <h2>{member.name}</h2>
            <p>{member.role}</p>
            <h3>{member.roll_no}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Team;
