"""
=============================================================================
DATABASE MODELS - PRODUCT & CATEGORY
=============================================================================

Defines the database schema for the e-commerce platform.

MODELS:
1. Category - Product categories (Electronics, Fashion, etc.)
2. Product - Individual products with pricing and stock information

FEATURES:
- Foreign key relationship between Product and Category
- Automatic timestamp tracking (ct_date for categories)
- Support for MRP and discounted pricing
- Stock quantity tracking
- Indexed in Elasticsearch for fuzzy search

FIELDS:
Category:
- ct_id: Primary key (auto-increment)
- ct_name: Category name (max 100 chars)
- ct_description: Category description (text)
- ct_date: Creation timestamp (auto)

Product:
- pdt_id: Primary key (auto-increment)
- pdt_name: Product name (max 200 chars)
- pdt_mrp: Maximum Retail Price (decimal)
- pdt_dis_price: Discounted price (decimal, optional)
- pdt_qty: Stock quantity (integer)
- ct: Foreign key to Category

=============================================================================
"""

from django.db import models

class Category(models.Model):
    ct_id = models.AutoField(primary_key=True) 
    ct_name = models.CharField(max_length=100)
    ct_description = models.CharField(max_length=255, blank=True)
    ct_date = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'categories'

    def __str__(self):
        return self.ct_name


class Product(models.Model):
    pdt_id = models.AutoField(primary_key=True)
    pdt_name = models.CharField(max_length=150)
    pdt_mrp = models.DecimalField(max_digits=10, decimal_places=2)
    pdt_dis_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    pdt_qty = models.IntegerField(default=0)
    ct = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='products', db_column='ct_id')

    class Meta:
        db_table = 'products'

    def __str__(self):
        return self.pdt_name
