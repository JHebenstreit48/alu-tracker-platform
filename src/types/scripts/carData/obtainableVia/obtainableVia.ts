export type Bucket = 'newFormat' | 'partial' | 'oldFormat' | 'empty' | 'null' | 'noField';

export type CarRecord = {
  brand: string;
  model: string;
  carClass: string;
  bucket: Bucket;
  label: string;
  inCarJson: boolean;
};

export type BucketCounts = Record<Bucket, number>;