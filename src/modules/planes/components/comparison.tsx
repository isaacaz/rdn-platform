import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CheckIcon, MinusIcon } from "lucide-react";
import { planFeatures } from "../data/data";

const Comparison = () => {
  return (
    <div className="mt-20 lg:mt-32">
      <div className="lg:text-center mb-10 lg:mb-20">
        <h3 className="text-2xl font-semibold dark:text-white">
          Comparar planes
        </h3>
      </div>
      {/* xs to lg */}
      <Table className="hidden lg:table">
        <TableHeader>
          <TableRow className="bg-muted hover:bg-muted">
            <TableHead className="w-3/12 text-primary">Plans</TableHead>
            <TableHead className="w-2/12 text-primary text-lg font-medium text-center">
              Expo Sur
            </TableHead>
            <TableHead className="w-2/12 text-primary text-lg font-medium text-center">
              Business
            </TableHead>

            <TableHead className="w-2/12 text-primary text-lg font-medium text-center">
              Stand
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {planFeatures.map((featureType) => (
            <>
              <TableRow className="bg-muted/50" key={featureType.type}>
                <TableCell colSpan={5} className="font-bold">
                  {featureType.type}
                </TableCell>
              </TableRow>
              {featureType.features.map((feature) => (
                <TableRow key={feature.name} className="text-muted-foreground">
                  <TableCell>{feature.name}</TableCell>
                  <TableCell>
                    <div className="mx-auto w-min">
                      {feature.expoSur ? (
                        <CheckIcon className="h-5 w-5" />
                      ) : (
                        <MinusIcon className="h-5 w-5" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="mx-auto w-min">
                      {feature.business ? (
                        <CheckIcon className="h-5 w-5" />
                      ) : (
                        <MinusIcon className="h-5 w-5" />
                      )}
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="mx-auto w-min">
                      {feature.stand ? (
                        <CheckIcon className="h-5 w-5" />
                      ) : (
                        <MinusIcon className="h-5 w-5" />
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </>
          ))}
        </TableBody>
      </Table>

      <div className="space-y-24 lg:hidden">
        <section>
          <div className="mb-4">
            <h4 className="text-xl font-medium">Free</h4>
          </div>
          <Table>
            {planFeatures.map((featureType) => (
              <>
                <TableRow
                  key={featureType.type}
                  className="bg-muted hover:bg-muted"
                >
                  <TableCell
                    colSpan={2}
                    className="w-10/12 text-primary font-bold"
                  >
                    {featureType.type}
                  </TableCell>
                </TableRow>
                {featureType.features.map((feature) => (
                  <TableRow
                    className="text-muted-foreground"
                    key={feature.name}
                  >
                    <TableCell className="w-11/12">{feature.name}</TableCell>
                    <TableCell className="text-right">
                      {feature.stand ? (
                        <CheckIcon className="h-5 w-5" />
                      ) : (
                        <MinusIcon className="h-5 w-5" />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </>
            ))}
          </Table>
        </section>

        <section>
          <div className="mb-4">
            <h4 className="text-xl font-medium">Startup</h4>
          </div>
          <Table>
            {planFeatures.map((featureType) => (
              <>
                <TableRow
                  key={featureType.type}
                  className="bg-muted hover:bg-muted"
                >
                  <TableCell
                    colSpan={2}
                    className="w-10/12 text-primary font-bold"
                  >
                    {featureType.type}
                  </TableCell>
                </TableRow>
                {featureType.features.map((feature) => (
                  <TableRow
                    className="text-muted-foreground"
                    key={feature.name}
                  >
                    <TableCell className="w-11/12">{feature.name}</TableCell>
                    <TableCell className="text-right">
                      {feature.business ? (
                        <CheckIcon className="h-5 w-5" />
                      ) : (
                        <MinusIcon className="h-5 w-5" />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </>
            ))}
          </Table>
        </section>

        <section>
          <div className="mb-4">
            <h4 className="text-xl font-medium">Team</h4>
          </div>
          <Table>
            {planFeatures.map((featureType) => (
              <>
                <TableRow
                  key={featureType.type}
                  className="bg-muted hover:bg-muted"
                >
                  <TableCell
                    colSpan={2}
                    className="w-10/12 text-primary font-bold"
                  >
                    {featureType.type}
                  </TableCell>
                </TableRow>
                {featureType.features.map((feature) => (
                  <TableRow
                    className="text-muted-foreground"
                    key={feature.name}
                  >
                    <TableCell className="w-11/12">{feature.name}</TableCell>
                    <TableCell className="text-right">
                      {feature.stand ? (
                        <CheckIcon className="h-5 w-5" />
                      ) : (
                        <MinusIcon className="h-5 w-5" />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </>
            ))}
          </Table>
        </section>
        <section>
          <div className="mb-4">
            <h4 className="text-xl font-medium">Enterprise</h4>
          </div>
          <Table>
            {planFeatures.map((featureType) => (
              <>
                <TableRow
                  key={featureType.type}
                  className="bg-muted hover:bg-muted"
                >
                  <TableCell
                    colSpan={2}
                    className="w-10/12 text-primary font-bold"
                  >
                    {featureType.type}
                  </TableCell>
                </TableRow>
                {featureType.features.map((feature) => (
                  <TableRow
                    className="text-muted-foreground"
                    key={feature.name}
                  >
                    <TableCell className="w-11/12">{feature.name}</TableCell>
                    <TableCell className="text-right">
                      {feature.stand ? (
                        <CheckIcon className="h-5 w-5" />
                      ) : (
                        <MinusIcon className="h-5 w-5" />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </>
            ))}
          </Table>
        </section>
      </div>
      {/* End xs to lg */}
    </div>
  );
};

export default Comparison;
