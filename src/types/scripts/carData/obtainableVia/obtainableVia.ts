export type Bucket = 'newFormat' | 'partial' | 'oldFormat' | 'missing';

export type CarRecord = {
  brand: string;
  model: string;
  carClass: string;
  bucket: Bucket;
};

export type BucketCounts = Record<Bucket, number>;