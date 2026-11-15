import { Card, CardContent, CardHeader, CardTitle } from "@/components/UI/card";

interface IProps {
  totalClients: number;
  totalProperties: number;
  activeDeals: number;
  totalRevenue: number;
}

const StatCards = ({
  totalClients,
  totalProperties,
  activeDeals,
  totalRevenue,
}: IProps) => {
  const stats = [
    { title: "Total Clients", value: totalClients, color: "#0b4f4a" },
    { title: "Total Properties", value: totalProperties, color: "#a87b4f" },
    { title: "Active Deals", value: activeDeals, color: "#5b84a8" },
    { title: "Total Revenue", value: totalRevenue, color: "#4a9068" },
  ];

  return (
    <div className="grid grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader>
            <CardTitle>{stat.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold" style={{ color: stat.color }}>
              {stat.value.toLocaleString("en-US")}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatCards;
