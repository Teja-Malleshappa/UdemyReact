import { calculateInvestmentResults, formatter } from "../util/investment";

const Results = ({ inputs }) => {
  const results = calculateInvestmentResults(inputs);
  console.log(inputs)

  const initialInvestment =
    results[0]?.valueEndOfYear -
    results[0]?.interest -
    results[0]?.annualInvestment;

  return (
    <table id="result">
      <thead>
        <tr>
          <td>Year</td>
          <td>Investment Value</td>
          <td>Interest (Year)</td>
          <td>Total Interest</td>
          <td>Invested Capital</td>
        </tr>
      </thead>
      <tbody>
        {results?.map(
          ({ year, valueEndOfYear, interest, annualInvestment }) => {
            const totalInterset =
              valueEndOfYear - annualInvestment * year - initialInvestment;
            const investedCapital = valueEndOfYear - totalInterset  
            return (
              <tr>
                <td>{year}</td>
                <td>{formatter.format(valueEndOfYear) }</td>
                <td>{formatter.format(interest)}</td>
                <td>{formatter.format(totalInterset)}</td>
                <td>{formatter.format(investedCapital)}</td>
              </tr>
            );
          }
        )}
      </tbody>
    </table>
  );
};

export default Results;
