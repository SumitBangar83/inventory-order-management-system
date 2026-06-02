from pydantic import BaseModel, ConfigDict
from uuid import UUID
from datetime import datetime
from typing import List, Optional
from .customer import Customer
from .product import Product

class OrderItemBase(BaseModel):
    product_id: UUID
    quantity: int

class OrderItemCreate(OrderItemBase):
    pass

class OrderItem(OrderItemBase):
    id: UUID
    order_id: UUID
    unit_price: float
    product: Optional[Product] = None

    model_config = ConfigDict(from_attributes=True)

class OrderBase(BaseModel):
    customer_id: UUID

class OrderCreate(OrderBase):
    items: List[OrderItemCreate]

class Order(OrderBase):
    id: UUID
    total_amount: float
    created_at: datetime
    items: List[OrderItem] = []
    customer: Optional[Customer] = None

    model_config = ConfigDict(from_attributes=True)
