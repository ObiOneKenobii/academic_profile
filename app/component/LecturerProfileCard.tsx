type Props = {
  Name: string;
  Title: string;
  Age: number;
};

export default function ProfileCard({ Name, Title, Age }: Props) {
  return (
    <div className="profile-card border rounded-xl p-4 shadow-md color-gray-800 bg-black ">
      <h2>{Name}</h2>
      <p>Title: {Title}</p>
      <p>Age: {Age}</p>
    </div>
  );
}
