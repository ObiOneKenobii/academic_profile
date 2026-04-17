type Props = {
  studentname: string;
  matricNo: string;
  student_info: string;
};

export default function ProfileCard({ studentname, matricNo, student_info }: Props) {
  return (
    <div className="profile-card border rounded-xl p-4 shadow-md color-gray-800 bg-black ">
      <h2>{studentname}</h2>
      <p>Matric No: {matricNo}</p>
      <p>{student_info}</p>
    </div>
  );
}
