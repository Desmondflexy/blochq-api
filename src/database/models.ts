import { BelongsTo, Column, DataType, ForeignKey, HasMany, Model, Table } from "sequelize-typescript";
import { OperatorSectorEnum } from "src/common/enums";

@Table({ tableName: "operators" })
export class Operator extends Model<Operator> {
    @Column({
        allowNull: false,
        set(value: string) {
            this.setDataValue("name", value.toUpperCase());
        },
    })
    declare name: string;

    @Column({ type: DataType.ENUM(...Object.values(OperatorSectorEnum)), allowNull: false })
    declare sector: OperatorSectorEnum;

    @Column({ allowNull: false })
    declare desc: string;

    @HasMany(() => Customer)
    customers: Customer[];

    @HasMany(() => Product)
    products: Product[];
}

@Table({ tableName: "products" })
export class Product extends Model<Product> {
    @Column({ allowNull: false })
    declare name: string;

    @Column
    declare fee: number;

    @Column
    declare validity: string;

    @ForeignKey(() => Operator)
    @Column({ allowNull: false })
    declare operatorId: number;

    @BelongsTo(() => Operator)
    operator: Operator;
}

@Table({ tableName: "customers" })
export class Customer extends Model<Customer> {
    @Column({ allowNull: false })
    fullname: string;

    @Column
    address: string;

    @ForeignKey(() => Operator)
    @Column({ allowNull: false })
    operatorId: number;

    @BelongsTo(() => Operator)
    operator: Operator;

    @Column({ allowNull: false })
    deviceNumber: string;
}
