function Empty({ resourceName }) {
  const capitalized =
    resourceName.charAt(0).toUpperCase() + resourceName.slice(1);
  // console.log(capitalized);
  capitalized;
  return <p>No {capitalized} Could Be Found...</p>;
}

export default Empty;
