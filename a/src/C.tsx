import { graphql, useFragment } from "react-relay";

export default function C({ data: dataKey }: { data: C_data$key }) {
  const data = useFragment(
    graphql`
      fragment C_data on Query {
        hello
      }
    `,
    dataKey
  );
  return <div>{data.hello}</div>;
}
